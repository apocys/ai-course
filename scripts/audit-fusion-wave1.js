const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const sessions=['beginner-01','beginner-02','beginner-03','intermediate-01'];
const languages=['en','fr'];
const supports=['course','guide','exercises','quiz','slides'];
const concepts={
 'beginner-01':[/operational|opérationnel/,/model|modèle/,/assistant/,/agent/,/robot/,/rule|règle/,/learning|apprentissage/,/hybrid|hybride/,/ground|ancrage/,/sentien/],
 'beginner-02':[/crawl/,/extract/,/filter|filtr/,/dedup|dédup/,/provenance/,/contamin/,/leakage|fuite/,/pre-training|pré-entraînement/,/post-training|post-entraînement/,/inference|inférence/,/markov/,/transformer/,/token/,/document/,/tb/],
 'beginner-03':[/token/,/identifi|\bids?\b/,/embedding/,/contextual|contextuel/,/distribution/,/static|statique/,/attention/,/retrieval|recherche/,/truth|vérité/],
 'intermediate-01':[/residual|résidu/,/normalization|normalisation/,/attention/,/feed-forward/,/loss|perte/,/backprop|rétroprop/,/update|mise à jour/,/kv cache|cache kv/,/scal|échelle/,/memori|mémori/,/generalization|généralisation/,/token/,/document/,/tb/]
};
const mapping={'beginner-01':'operational-distinctions.svg','beginner-02':'fog-constellation.svg','beginner-03':'embedding-context.svg','intermediate-01':'transformer-flow.svg'};
const strip=h=>h.replace(/<style>[\s\S]*?<\/style>/g,' ').replace(/<script>[\s\S]*?<\/script>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/gi,' ').replace(/\s+/g,' ').toLowerCase();
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const sections=(h,c)=>[...h.matchAll(new RegExp(`<section[^>]*class="[^"]*${c}[^"]*"[^>]*>([\\s\\S]*?)<\\/section>`,'g'))].map(m=>strip(m[1]));
function auditWave1(root=path.join(__dirname,'..')){
 const base=path.join(root,'fusion-preview','wave-1'),errors=[];let artifacts=0;
 const quizHashes={en:[],fr:[]},exerciseHashes={en:[],fr:[]};
 for(const lang of languages) for(const id of sessions) for(const support of supports){
  const file=path.join(base,lang,id,`${support}.html`); if(!fs.existsSync(file)){errors.push(`missing ${path.relative(root,file)}`);continue}
  artifacts++;const html=fs.readFileSync(file,'utf8'),body=strip(html),rel=path.relative(root,file);
  if(!html.includes('data-preview-only="true"'))errors.push(`not preview-only: ${rel}`);
  if(!/(AI draft|Brouillon IA)/.test(html))errors.push(`editorial boundary missing: ${rel}`);
  if(/44t filtered web data|60% (?:is|est) english/i.test(body))errors.push(`forbidden generic claim: ${rel}`);
  for(const step of ['hook','analogy','mechanism','why','boundary','worked','challenge','feedback','transfer','recap'])if(!html.includes(`data-step="${step}"`))errors.push(`${rel} lacks structured ${step}`);
  for(const re of concepts[id])if(!re.test(body))errors.push(`${rel} lacks concept ${re}`);
  if(!html.includes(`../../assets/${mapping[id]}`))errors.push(`${rel} has wrong visual mapping`);
  if(id==='beginner-02'&&!(/markov/.test(body)&&/(local|neighbor|voisin)/.test(body)&&/(long-range|longer|distant|lointain)/.test(body)&&/transformer/.test(body)))errors.push(`${rel} lacks Markov/local versus transformer context contrast`);
  const full=id==='beginner-02'||id==='intermediate-01';for(const src of ['2406.17557','2506.20920','2407.21783','2307.09288']){if(full&&!html.includes(src))errors.push(`${rel} lacks ${src}`);if(!full&&html.includes(src))errors.push(`${rel} has padded ${src}`)}
  if(!full&&!/no corpus.statistic is needed|aucune statistique de corpus n.est nécessaire/.test(body))errors.push(`${rel} lacks no-statistic evidence note`);
  if(lang==='fr'&&id==='beginner-03'){if(!(/grue/.test(body)&&/oiseau/.test(body)&&/machine/.test(body)&&/bank/.test(body)&&/banque/.test(body)&&/rive/.test(body)))errors.push(`${rel} lacks correct French polysemy/translation treatment`);if(/(?:banque (?:signifie|désigne|veut dire).{0,40}(?:rive|bord de rivière))|(?:(?:rive|bord de rivière).{0,40}(?:est un sens|est le sens).{0,20}banque)/.test(body))errors.push(`${rel} implies false banque river polysemy`)}
  if(support==='quiz'){const q=sections(html,'question');if(q.length<5)errors.push(`${rel} has only ${q.length} questions`);for(const [i,x]of q.entries())if((x.match(/correct|distractor|distracteur/g)||[]).length<4)errors.push(`${rel} Q${i+1} lacks option feedback`);quizHashes[lang].push(hash(q.join('|')))}
  if(support==='exercises'){const e=sections(html,'exercise');if(e.length!==3)errors.push(`${rel} expected 3 exercises`);if(e[2])exerciseHashes[lang].push(hash(e[2]));if(!/dedicated answer key|corrigé dédié/.test(body))errors.push(`${rel} lacks dedicated key`)}
  if(lang==='fr'&&support==='guide'&&/mécanisme with|with visual|speaker note|worked diagnosis/i.test(html))errors.push(`untranslated phrase: ${rel}`);
 }
 for(const lang of languages){if(new Set(quizHashes[lang]).size!==4)errors.push(`${lang} quiz bodies are not distinct`);if(new Set(exerciseHashes[lang]).size!==4)errors.push(`${lang} Exercise 3 bodies are not distinct`)}
 for(const asset of ['operational-distinctions.svg','data-refinery.svg','fog-constellation.svg','embedding-context.svg','transformer-flow.svg']){const f=path.join(base,'assets',asset);if(!fs.existsSync(f))errors.push(`missing asset ${asset}`);else{const svg=fs.readFileSync(f,'utf8');if(!/<title(?:\s[^>]*)?>/.test(svg)||!/<desc(?:\s[^>]*)?>/.test(svg))errors.push(`inaccessible asset ${asset}`)}}
 const labFile=path.join(base,'interactive','context-lab.html');if(!fs.existsSync(labFile))errors.push('missing context lab');else{const h=fs.readFileSync(labFile,'utf8');for(const x of ['Context representation lab','Laboratoire de représentation contextuelle','Wetland: wings','Marais : ailes','Building site: load','Chantier : charge','getElementById','aria-live="polite"','<noscript>','prefers-reduced-motion','max-width:390px','touch-action'])if(!h.includes(x))errors.push(`context lab lacks ${x}`);for(const id of ['languageButton','birdButton','machineButton','status'])if(!new RegExp(`const ${id}=document\\.getElementById\\('${id}'\\)`).test(h))errors.push(`context lab lacks explicit DOM binding for ${id}`);if(/<script[^>]+src=|https?:\/\/.*\.js|\sonclick\s*=/.test(h))errors.push('context lab has external or inline-handler script')}
 return{artifacts,errors,quizHashes,exerciseHashes};
}
if(require.main===module){const r=auditWave1();console.log(`Wave 1 preview artifacts: ${r.artifacts}/40`);console.log(`Quiz hashes EN: ${r.quizHashes.en.join(' ')}`);console.log(`Quiz hashes FR: ${r.quizHashes.fr.join(' ')}`);console.log(`Exercise 3 hashes EN: ${r.exerciseHashes.en.join(' ')}`);console.log(`Exercise 3 hashes FR: ${r.exerciseHashes.fr.join(' ')}`);if(r.errors.length){console.error(r.errors.join('\n'));process.exitCode=1}else console.log('Wave 1 preview audit: PASS')}
module.exports={auditWave1};
