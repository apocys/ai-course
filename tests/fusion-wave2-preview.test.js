const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const {evidenceFixtures}=require('../fusion-preview/wave-2/evidence-fixtures.js');
const root=path.join(__dirname,'..'),base=path.join(root,'fusion-preview','wave-2');
const sessions=['beginner-04','beginner-09','intermediate-02','intermediate-03','intermediate-04','intermediate-05','advanced-08'],langs=['en','fr'],supports=['course','guide','exercises','quiz','slides'];
const read=(...p)=>fs.readFileSync(path.join(...p),'utf8');
const strip=h=>h.replace(/<style>[\s\S]*?<\/style>/g,' ').replace(/<script>[\s\S]*?<\/script>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const blocks=(h,selector)=>[...h.matchAll(new RegExp(`<section[^>]*${selector}[^>]*>([\\s\\S]*?)<\\/section>`,'g'))].map(m=>m[1]);
const concepts={'beginner-04':[/truth|vérité/,/hallucination/,/calibr/,/evidence|preuve/,/responsible|responsable/,/abstain|abstention|s’abstenir/],'beginner-09':[/claim|affirmation/,/source/,/corrobor|recoup/,/hallucination/,/evidence|preuve/,/calibr/],'intermediate-02':[/uncertainty|incertitude/,/calibr/,/confidence|confiance/,/reliability|fiabilité/,/brier/,/abstention|abstain/],'intermediate-03':[/evalu|évalu/,/golden set|jeu de référence/,/factual|factuel|exactitude/,/ground|ancrage/,/calibr/,/error|erreur/],'intermediate-04':[/retrieval|recherche/,/rag/,/chunk|découp/,/embedding/,/rerank|reclass/,/ground|ancrage/],'intermediate-05':[/ground|ancrage/,/citation/,/entail|implication/,/tool|outil/,/provenance/,/diagnos/],'advanced-08':[/architecture/,/ground|ancrage/,/provenance/,/evalu|évalu/,/policy|politique/,/observab/]};
const mapping={'beginner-04':'truth-ladder.svg','beginner-09':'verification-compass.svg','intermediate-02':'calibration-curve.svg','intermediate-03':'evaluation-matrix.svg','intermediate-04':'rag-pipeline.svg','intermediate-05':'failure-tree.svg','advanced-08':'truth-architecture.svg'};
const codes={'beginner-04':'B4','beginner-09':'B9','intermediate-02':'I2','intermediate-03':'I3','intermediate-04':'I4','intermediate-05':'I5','advanced-08':'A8'};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const citationMarkup=(lang,key)=>` <a class="claim-citation" data-source="${key}" href="`;
function svgStructure(h){return h.replace(/<title[\s\S]*?<\/title>|<desc[\s\S]*?<\/desc>|<text[\s\S]*?<\/text>/g,'').replace(/\s(?:id|aria-labelledby)="[^"]*"/g,'').replace(/>\s+</g,'><').replace(/\s+/g,' ').trim();}

test('exactly 70 support artifacts remain preview-only and semantically complete',()=>{let count=0;for(const l of langs)for(const id of sessions)for(const sup of supports){const f=path.join(base,l,id,sup+'.html');assert.ok(fs.existsSync(f),f);count++;const h=read(f),b=strip(h);assert.match(h,/data-preview-only="true"/);assert.match(h,/data-wave="2"/);assert.match(h,/AI draft|Brouillon IA/);for(const step of ['hook','analogy','mechanism','why','boundary','worked','challenge','feedback','transfer','recap'])assert.ok(h.includes(`data-step="${step}"`),`${f} lacks ${step}`);for(const re of concepts[id])assert.match(b,re,`${f} lacks ${re}`);assert.ok(h.includes(`../../assets/${mapping[id]}`));if(l==='fr')assert.doesNotMatch(b,/learning outcomes|speaker move|dedicated answer key|worked example|why it matters/);}assert.equal(count,70);});

test('35 questions per language have authored choices, misconception feedback, and globally varied keys',()=>{const sequences={};for(const l of langs){const allOptions=[],allFeedback=[],allKeys=[],sessionKeys=[];for(const id of sessions){const h=read(base,l,id,'quiz.html'),qs=blocks(h,'class="question"');assert.equal(qs.length,5,`${l}/${id}`);const keys=[...h.matchAll(/data-correct="([A-D])"/g)].map(m=>m[1]);assert.equal(keys.length,5);assert.ok(new Set(keys).size>=3,`${l}/${id} key positions are predictable: ${keys}`);sessionKeys.push(keys.join(''));allKeys.push(...keys);for(const q of qs){const options=[...q.matchAll(/<strong>[A-D]\. ([\s\S]*?)<\/strong>/g)].map(m=>strip(m[1]));const feedback=[...q.matchAll(/<p class="option-feedback">([\s\S]*?)<\/p>/g)].map(m=>strip(m[1]).replace(/^(correct|distractor|distracteur)\s*[—-]\s*/,''));assert.equal(options.length,4);assert.equal(feedback.length,4);assert.equal(new Set(options).size,4);assert.equal(new Set(feedback).size,4);allOptions.push(...options);allFeedback.push(...feedback);}}sequences[l]=sessionKeys;assert.ok(new Set(sessionKeys).size>=5,`${l}: fewer than 5 session key sequences: ${sessionKeys}`);assert.notEqual(new Set(sessionKeys).size,1,`${l}: identical fixed sequence across all sessions`);const counts=Object.fromEntries('ABCD'.split('').map(k=>[k,allKeys.filter(x=>x===k).length]));assert.ok(Math.max(...Object.values(counts))-Math.min(...Object.values(counts))<=3,`${l}: pathological column bias ${JSON.stringify(counts)}`);assert.equal(allKeys.length,35);assert.equal(new Set(allKeys).size,4);assert.ok(new Set(allOptions).size>=130,`${l}: repeated options`);assert.ok(new Set(allFeedback).size>=130,`${l}: repeated feedback`);}assert.deepEqual(sequences.fr,sequences.en,'EN/FR answer-key sequences differ');});

test('teacher-guide timing, misconceptions, checks, questions/differentiation, and rubrics are session-authored',()=>{for(const l of langs){const categoryHashes={timing:[],misconceptions:[],checks:[],questions:[],rubric:[]};for(const id of sessions){const h=read(base,l,id,'guide.html');for(const category of Object.keys(categoryHashes)){const m=h.match(new RegExp(`<section[^>]*data-guide="${category}"[^>]*>([\\s\\S]*?)<\\/section>`));assert.ok(m,`${l}/${id} missing ${category}`);const b=strip(m[1]);assert.ok(b.length>120,`${l}/${id}/${category} too thin`);categoryHashes[category].push(hash(b));}assert.match(strip(h),/120 minutes/);assert.ok((h.match(/class="claim-citation"/g)||[]).length>=4);}for(const [category,hashes] of Object.entries(categoryHashes))assert.equal(new Set(hashes).size,7,`${l} repeated guide ${category}`);}});

test('claim-level evidence fixtures have complete structural coverage and immediate citation adjacency',()=>{
 const fixtureKeys=new Set(evidenceFixtures.map(f=>`${f.session}/${f.step}`));
 assert.equal(evidenceFixtures.length,28);
 assert.equal(fixtureKeys.size,28,'duplicate fixture session/step');
 for(const f of evidenceFixtures){assert.ok(f.en&&f.fr&&f.scope);assert.ok(f.sources.length>0);}
 const expected={
  'B4/boundary':{en:'The NIST profile calls for empirical evaluation of claims about a generative-AI system’s capabilities.',fr:'Le profil du NIST demande une évaluation empirique des affirmations sur les capacités d’un système d’IA générative.'},
  'B9/boundary':{en:'NIST recommends evaluating generated content for validity and reliability.',fr:'Le NIST recommande d’évaluer la validité et la fiabilité du contenu généré.'},
  'I3/mechanism':{en:'NIST calls for valid measurement, ALCE evaluates citation precision and citation recall, and calibration work compares confidence with observed accuracy.',fr:'Le NIST demande des mesures valides, ALCE évalue la précision et le rappel des citations, et les travaux sur la calibration comparent confiance et exactitude observée.'},
  'I3/why':{en:'The NIST AI RMF emphasizes measuring, documenting, and monitoring risks.',fr:'Le cadre AI RMF du NIST met l’accent sur la mesure, la documentation et le suivi des risques.'},
  'I5/mechanism':{en:'ALCE separates citation precision from citation recall, while W3C PROV models entities, activities, agents, and their relations.',fr:'ALCE distingue la précision du rappel des citations, tandis que W3C PROV modélise entités, activités, agents et leurs relations.'},
  'I5/why':{en:'In ALCE, citation recall asks whether the cited passages jointly and fully support each statement that needs evidence, while citation precision detects citations that are irrelevant to their associated statement, including citations that add no necessary support beyond the other cited passages.',fr:'Dans ALCE, le rappel des citations vérifie si les passages cités, pris ensemble, étayent entièrement chaque affirmation qui exige une preuve, tandis que leur précision détecte les citations non pertinentes pour l’affirmation associée, notamment celles qui n’ajoutent aucun appui nécessaire aux autres passages cités.'},
  'I5/recap':{en:'Citation precision and citation recall are distinct checks, and provenance records derivation relationships.',fr:'La précision et le rappel des citations sont deux contrôles distincts, et la provenance enregistre des relations de dérivation.'}
 };
 for(const [key,value] of Object.entries(expected)){const [session,step]=key.split('/'),fixture=evidenceFixtures.find(f=>f.session===session&&f.step===step);assert.deepEqual({en:fixture.en,fr:fixture.fr},value,key);}
 for(const f of evidenceFixtures){
  assert.doesNotMatch(f.en,/capabilities and limitations|rather than treating fluency as proof|rather than relying on one undifferentiated score|citation correctness|citation completeness/i,`${f.session}/${f.step} rejected EN phrase remains in cited proposition`);
  assert.doesNotMatch(f.fr,/capacités et limites|plutôt que de prendre sa fluidité pour une preuve|plutôt que sur un score unique indifférencié|correction et complétude|correction des citations|complétude des citations/i,`${f.session}/${f.step} rejected FR phrase remains in cited proposition`);
 }
 for(const l of langs)for(const id of sessions)for(const sup of supports){
  const h=read(base,l,id,sup+'.html'),code=codes[id];
  const proximal=[...h.matchAll(/<a class="claim-citation" data-source="([^"]+)" href="(https:[^"]+)"/g)];
  assert.ok(proximal.length>=4,`${l}/${id}/${sup} has bibliography-only citations`);
  for(const step of ['mechanism','why','boundary','recap']){
   const fixture=evidenceFixtures.find(f=>f.session===code&&f.step===step);
   assert.ok(fixture,`missing fixture ${code}/${step}`);
   const section=h.match(new RegExp(`<section[^>]*data-step="${step}"[^>]*>([\\s\\S]*?)<\\/section>`));
   assert.ok(section,`${l}/${id}/${sup}/${step}`);
   const proposition=esc(fixture[l]);
   const start=section[1].indexOf(proposition);
   assert.notEqual(start,-1,`${l}/${id}/${sup}/${step} lacks exact fixture proposition: ${fixture[l]}`);
   let cursor=start+proposition.length;
   for(const key of fixture.sources){
    assert.equal(section[1].slice(cursor,cursor+citationMarkup(l,key).length),citationMarkup(l,key),`${l}/${id}/${sup}/${step} citation ${key} is not immediately after its supported proposition`);
    const close=section[1].indexOf('</a>',cursor);assert.notEqual(close,-1);cursor=close+4;
   }
   const actual=[...section[1].matchAll(/class="claim-citation" data-source="([^"]+)"/g)].map(m=>m[1]);
   assert.deepEqual(actual,fixture.sources,`${l}/${id}/${sup}/${step} contains a citation without matching fixture scope`);
  }
  const bibliography=new Set([...h.matchAll(/<section class="evidence">[\s\S]*?<\/section>/g)].flatMap(m=>[...m[0].matchAll(/href="([^"]+)"/g)].map(x=>x[1])));
  for(const [,key,url] of proximal)assert.ok(bibliography.has(url),`${l}/${id}/${sup} bibliography lacks ${key}`);
 }
});

test('authored architecture and operating prescriptions are labeled as design recommendations',()=>{for(const l of langs)for(const id of ['intermediate-04','intermediate-05','advanced-08'])for(const sup of supports){const h=read(base,l,id,sup+'.html');assert.match(strip(h),l==='en'?/design recommendation/:/recommandation de conception/,`${l}/${id}/${sup}`);}});

test('seven accessible SVGs have genuinely unique normalized structures',()=>{const hashes=[];for(const asset of Object.values(mapping)){const h=read(base,'assets',asset);assert.match(h,/<title id="t">/);assert.match(h,/<desc id="d">/);assert.match(h,/role="img"/);assert.match(h,/aria-labelledby="t d"/);hashes.push(hash(svgStructure(h)));}assert.equal(new Set(hashes).size,7,hashes.join('\n'));});

test('interactive is bilingual, accessible, explicit-DOM, and dependency-free',()=>{const h=read(base,'interactive','evidence-diagnosis-lab.html');for(const token of ['Evidence diagnosis lab','Laboratoire de diagnostic des preuves','Retrieval failure','Échec de recherche','Citation entailment failure','Échec d’implication de la citation','aria-live="polite"','<noscript>','touch-action:manipulation','prefers-reduced-motion','max-width:420px'])assert.ok(h.includes(token),token);for(const id of ['languageButton','retrievalButton','entailmentButton','calibrationButton','status'])assert.match(h,new RegExp(`const ${id}=document\\.getElementById\\('${id}'\\)`));assert.doesNotMatch(h,/<script[^>]+src=|\sonclick\s*=|https?:\/\/[^'" ]+\.js/);});

test('preview has no external dependency or secret patterns',()=>{for(const l of langs)for(const id of sessions)for(const sup of supports){const h=read(base,l,id,sup+'.html');assert.doesNotMatch(h,/<script|<link[^>]+stylesheet|npm |node_modules|AKIA[0-9A-Z]{16}|(?:^|[^A-Za-z])sk-[A-Za-z0-9_-]{20,}|BEGIN (?:RSA |OPENSSH )?PRIVATE KEY/);}});

test('deterministic generator is idempotent',()=>{const files=[];for(const l of langs)for(const id of sessions)for(const sup of supports)files.push(path.join(base,l,id,sup+'.html'));for(const a of Object.values(mapping))files.push(path.join(base,'assets',a));files.push(path.join(base,'interactive','evidence-diagnosis-lab.html'));const before=files.map(f=>hash(read(f)));require('node:child_process').execFileSync(process.execPath,[path.join(base,'generate.js')],{stdio:'pipe'});const after=files.map(f=>hash(read(f)));assert.deepEqual(after,before);});

test('audit passes',()=>{const r=require('../scripts/audit-fusion-wave2.js').auditWave2(root);assert.equal(r.artifacts,70);assert.deepEqual(r.errors,[]);});
