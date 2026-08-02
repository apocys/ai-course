#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {analyze,hash,walk}=require('../fusion-preview/wave-6/generate.js');
const req=['README.md','claim-citation-ledger.json','editorial-report.json','editorial-report.md','explorer.html','generate.js','harmonization-manifest.json','style-guide.json','teacher-guide-matrix.json','visual-accessibility-catalog.json'];
const stable=x=>JSON.stringify(x),pause=ms=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms);
function corpusFingerprint(root){
 const rows=[];for(let wave=1;wave<=5;wave++){const dir=path.join(root,'fusion-preview',`wave-${wave}`);for(const file of walk(dir).sort()){const rel=path.relative(root,file).replaceAll('\\','/'),body=fs.readFileSync(file);rows.push(`${rel}\0${body.length}\0${crypto.createHash('sha256').update(body).digest('hex')}`)}}
 return hash(rows.join('\n'));
}
function analyzeStable(root){
 let lastError;
 for(let attempt=0;attempt<40;attempt++)try{
  const before=corpusFingerprint(root);pause(20);if(before!==corpusFingerprint(root))continue;
  const fresh=analyze(root);if(before===corpusFingerprint(root))return fresh;
 }catch(e){lastError=e}
 throw new Error(`could not obtain a stable Waves 1-5 snapshot${lastError?`: ${lastError.message}`:''}`);
}
function auditWave6(root=path.join(__dirname,'..')){
 const base=path.join(root,'fusion-preview','wave-6'),errors=[],checks={enFrDrift:true,ownership:true,untranslatedLabels:true,genericPedagogy:true,guideConsistency:true,citationDrift:true,recommendationDuplication:true,visualAccessibility:true,sessionAssociations:true,secretOrExternalDependency:true,scopeLeakage:true};
 const fail=(k,msg)=>{checks[k]=false;errors.push(`${k}: ${msg}`)};
 if(!fs.existsSync(base))return{errors:['scopeLeakage: missing wave-6 package'],checks,supports:0,visuals:0};
 const files=fs.readdirSync(base).sort();if(stable(files)!==stable(req.slice().sort()))fail('scopeLeakage',`inventory ${files.join(',')}`);
 let packet,fresh;try{packet={manifest:JSON.parse(fs.readFileSync(path.join(base,'harmonization-manifest.json'))),styleGuide:JSON.parse(fs.readFileSync(path.join(base,'style-guide.json'))),teacher:JSON.parse(fs.readFileSync(path.join(base,'teacher-guide-matrix.json'))),visualCatalog:JSON.parse(fs.readFileSync(path.join(base,'visual-accessibility-catalog.json'))),ledger:JSON.parse(fs.readFileSync(path.join(base,'claim-citation-ledger.json'))),report:JSON.parse(fs.readFileSync(path.join(base,'editorial-report.json'))),reportMd:fs.readFileSync(path.join(base,'editorial-report.md'),'utf8'),explorer:fs.readFileSync(path.join(base,'explorer.html'),'utf8')};fresh=analyzeStable(root)}catch(e){fail('scopeLeakage',e.message);return{errors,checks,supports:0,visuals:0}}
 const m=fresh.manifest;
 if(m.sessions.length!==29||m.treatments.length!==30||m.supportOwnership.length!==300)fail('ownership','source-derived inventory count');
 const coordinates=m.supportOwnership.map(x=>x.coordinate),paths=m.supportOwnership.map(x=>x.path);
 if(new Set(coordinates).size!==300||new Set(paths).size!==300)fail('ownership','duplicate ownership coordinate/path');
 const real=new Map();for(const x of m.supportOwnership){const p=path.join(root,x.path);if(!fs.existsSync(p)){fail('ownership',`missing ${x.path}`);continue}const rp=fs.realpathSync(p),old=real.get(rp);if(old)fail('ownership',`duplicate physical ownership path ${old} and ${x.path}`);else real.set(rp,x.path);const h=fs.readFileSync(p,'utf8'),a=(h.match(/<html\b[^>]*>/i)||[''])[0];if(!new RegExp(`(?:lang=["']${x.language}["'])`,'i').test(a))fail('ownership',`support language mismatch ${x.path}`)}
 const pairs=new Map();for(const x of m.supportOwnership){const k=`${x.treatment}:${x.support}`,s=pairs.get(k)||new Set();s.add(x.language);pairs.set(k,s)}if(pairs.size!==150||[...pairs.values()].some(s=>s.size!==2))fail('enFrDrift','source EN/FR pairing');
 const i6=m.sessions.find(x=>x.session==='I6');if(!i6||i6.treatments.length!==2||m.gaps.length!==1||m.gaps[0].session!=='B8')fail('ownership','I6 dual treatment or B8 gap');
 if(stable(packet.manifest)!==stable(fresh.manifest))fail('ownership','generated ownership packet drift from source corpus');
 const style=stable(packet.styleGuide);if(/\b(?:if|when)\b/i.test(packet.styleGuide.terms.map(x=>`${x.preferredFrench} ${x.avoidFrench}`).join(' ')))fail('untranslatedLabels','English if/when fragment in French recommendation');
 for(const token of ['go/no-go','adulte parrain','décision conséquente','preuve de biais','juridique/DPO']){const expected=fresh.report.findings.find(x=>x.current.toLowerCase()===token.toLowerCase());if(expected&&expected.coordinates.length!==expected.occurrenceCount)fail('untranslatedLabels',`incomplete coordinates for ${token}`)}
 const frFiles=m.supportOwnership.filter(x=>x.language==='fr').map(x=>x.path);const untranslated=/\b(?:the system|when accountability|if guaranteed|click here|learning objective|teacher note|student activity)\b/i;for(const rel of frFiles){const visible=fs.readFileSync(path.join(root,rel),'utf8').replace(/<style\b[\s\S]*?<\/style>|<script\b[\s\S]*?<\/script>|<[^>]+>/gi,' ');if(untranslated.test(visible))fail('untranslatedLabels',`untranslated English in ${rel}`)}
 if(stable(packet.teacher)!==stable(fresh.teacher))fail('guideConsistency','teacher matrix drift from reparsed guides');
 for(const row of fresh.teacher.rows){if(row.visibleCharacterCount<500||row.evidence.sections.count<2)fail('guideConsistency',`emptied/degraded ${row.path}`);for(const k of ['timing','misconceptions','checks','rubric','questions'])if(!row.criteria[k]||!row.evidence[k].count||!row.evidence[k].snippets.length)fail('guideConsistency',`${k} evidence absent ${row.path}`)}
 const titles=m.treatments.map(x=>x.title.en.toLowerCase());if(new Set(titles).size<20)fail('genericPedagogy','template-like titles');
 if(stable(packet.visualCatalog)!==stable(fresh.visualCatalog))fail('visualAccessibility','visual catalog drift from source SVG/reference corpus');
 if(fresh.visualCatalog.items.length!==36||fresh.visualCatalog.items.filter(x=>x.type==='svg').length!==31)fail('visualAccessibility','visual inventory');
 for(const x of fresh.visualCatalog.items){if(x.type==='svg'){const o=x.observed;if(o.role!=='img'||!o.title||!o.description||!o.viewBox||!o.ariaReferencesValid||!o.accessibleNaming)fail('visualAccessibility',`SVG role/title/desc/viewBox/name ${x.path}`);if(o.colorDependence.potentialColorOnly)fail('visualAccessibility',`color-only ${x.path}`);if(o.localizationContext.englishOnlyOnFrenchSupport&&!fresh.report.findings.some(f=>f.category==='visual-localization'&&f.path===x.path&&stable(f.coordinates)===stable(x.references.filter(r=>r.language==='fr').map(r=>({path:r.path,line:r.line,column:r.column,support:r.support,asset:x.path})))))fail('visualAccessibility',`unreported English-only shared SVG ${x.path}`)}}
 const freshAssociations=fresh.visualCatalog.items.flatMap(v=>v.references.map(r=>`${r.path}\0${v.path}`)).sort();const packetAssociations=packet.visualCatalog.items.flatMap(v=>(v.references||[]).map(r=>`${r.path}\0${v.path}`)).sort();if(stable(freshAssociations)!==stable(packetAssociations))fail('sessionAssociations','visual/interactive reference drift');
 if(stable(packet.ledger)!==stable(fresh.ledger))fail('citationDrift','URL/metadata/occurrence/corpus hash drift');
 if(!fresh.ledger.corpusHash||fresh.ledger.sources.some(x=>!x.canonicalTitle||!x.publisher||!x.verificationState||!x.metadataHash||!x.claimReview||x.occurrences!==x.occurrenceCoordinates.length))fail('citationDrift','incomplete citation metadata');
 for(const s of fresh.ledger.sources){
  const copy={...s};delete copy.metadataHash;if(s.metadataHash!==hash(JSON.stringify(copy)))fail('citationDrift',`metadata hash ${s.url}`);
  const required=new Set(fresh.ledger.claims.filter(c=>c.sourceUrl===s.url).map(c=>c.contextHash)).size;if(s.claimReview.required!==required||s.claimReview.reviewed>s.claimReview.required||s.claimReview.accepted>s.claimReview.reviewed||s.claimReview.supported+s.claimReview.partiallySupported+s.claimReview.unsupported+s.claimReview.insufficientEvidence!==s.claimReview.reviewed)fail('citationDrift',`claim-review counts ${s.url}`);
  if(s.evidenceReceipt){const p=path.join(root,s.evidenceReceipt.snapshotPath);if(!fs.existsSync(p)||hash(fs.readFileSync(p))!==s.evidenceReceipt.snapshotSha256)fail('citationDrift',`evidence receipt bytes ${s.url}`)}
  const verified=s.verificationState==='independently_verified';if(verified&&(!s.retrievalDate||s.claimReview.reviewed!==required||s.claimReview.accepted!==required))fail('citationDrift',`unsupported verified state ${s.url}`)
 }
 const recSignature=ledger=>{const groups=new Map();for(const r of ledger.recommendations){const k=r.text.toLowerCase().replace(/\s+/g,' ').trim(),arr=groups.get(k)||[];arr.push(`${r.path}:${r.line}:${r.column}`);groups.set(k,arr)}return [...groups].map(([text,coords])=>({text,coords:coords.sort()})).sort((a,b)=>a.text.localeCompare(b.text))};for(const r of fresh.ledger.recommendations)if(r.sourceUrl!==null)fail('recommendationDuplication',`sourced recommendation ${r.path}`);if(stable(recSignature(packet.ledger))!==stable(recSignature(fresh.ledger)))fail('recommendationDuplication','authored recommendation separation/duplication drift');
 if(stable(packet.report)!==stable(fresh.report)||packet.reportMd!==fresh.reportMd)fail('untranslatedLabels','editorial report drift/incomplete occurrences');
 const gates=fresh.report.integrationGates||{},gateValues=Object.values(gates),expectedRelease=fresh.report.summary.critical===0&&fresh.report.summary.important===0&&gateValues.length===4&&gateValues.every(x=>x.status==='pass');
 if(fresh.report.releaseCandidate!==expectedRelease)fail('citationDrift','release-candidate flag does not fail closed against integration evidence');
 const unverified=fresh.ledger.sources.filter(x=>x.verificationState!=='independently_verified');
 if(!gates.sourceVerification||gates.sourceVerification.total!==fresh.ledger.sources.length||gates.sourceVerification.verified!==fresh.ledger.sources.length-unverified.length||gates.sourceVerification.status!==(unverified.length?'blocked':'pass'))fail('citationDrift','source-verification gate inconsistent with ledger evidence');
 if(!gates.citationCoverage||!Array.isArray(gates.citationCoverage.uncataloguedExternalUrls)||gates.citationCoverage.status!==(gates.citationCoverage.uncataloguedExternalUrls.length?'blocked':'pass'))fail('citationDrift','citation-coverage gate inconsistent');
 if(!gates.compoundAttribution||!Array.isArray(gates.compoundAttribution.coordinates)||gates.compoundAttribution.status!==(gates.compoundAttribution.coordinates.length?'blocked':'pass'))fail('citationDrift','compound-attribution gate inconsistent');
 if(!gates.bilingualEditorialApproval||(!gates.bilingualEditorialApproval.reviewer&&gates.bilingualEditorialApproval.status!=='blocked'))fail('untranslatedLabels','bilingual human editorial approval does not fail closed');
 const h=packet.explorer;if(/<script[^>]+src=|<link[^>]+href=|fetch\s*\(/i.test(h))fail('secretOrExternalDependency','explorer external dependency');for(const token of ['filter-support','filter-language','support rows','visuals.join','interactives.join'])if(!h.includes(token))fail('sessionAssociations',`explorer support association ${token}`);
 const readme=fs.readFileSync(path.join(base,'README.md'),'utf8');if(!/preview-only/i.test(readme)||!/does not rewrite/i.test(readme)||!/No integration or routing/i.test(readme))fail('scopeLeakage','preview boundary');
 return{errors,checks,supports:m.supportOwnership.length,visuals:fresh.visualCatalog.items.length,claims:fresh.ledger.claims.length,recommendations:fresh.ledger.recommendations.length,findings:fresh.report.findings.length};
}
if(require.main===module){const root=process.argv[2]?path.resolve(process.argv[2]):path.join(__dirname,'..'),r=auditWave6(root);console.log(`Wave 6 support crosswalk: ${r.supports}/300`);console.log(`Wave 6 visual/interactive catalog: ${r.visuals}/36`);console.log(`Claims: ${r.claims||0}; recommendations: ${r.recommendations||0}; findings: ${r.findings||0}`);if(r.errors.length){console.error(r.errors.join('\n'));process.exitCode=1}else console.log('Wave 6 source-derived harmonization audit: PASS')}
module.exports={auditWave6};
