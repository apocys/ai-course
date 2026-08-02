'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),base=path.join(root,'fusion-preview','wave-6'),{auditWave6}=require('../scripts/audit-fusion-wave6.js');
const read=p=>fs.readFileSync(path.join(base,p),'utf8'),json=p=>JSON.parse(read(p)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const expected=['README.md','claim-citation-ledger.json','editorial-report.json','editorial-report.md','explorer.html','generate.js','harmonization-manifest.json','style-guide.json','teacher-guide-matrix.json','visual-accessibility-catalog.json'];
test('exact deterministic preview inventory and honest I6/B8 accounting',()=>{assert.deepEqual(walk(base).map(f=>path.relative(base,f)).sort(),expected);const m=json('harmonization-manifest.json');assert.equal(m.sessions.length,29);assert.equal(m.treatments.length,30);assert.equal(m.supportOwnership.length,300);assert.equal(new Set(m.supportOwnership.map(x=>x.path)).size,300);assert.equal(m.sessions.find(x=>x.session==='I6').treatments.length,2);assert.equal(m.gaps[0].session,'B8')});
test('source-derived guide, visual, citation and editorial evidence is detailed',()=>{const g=json('teacher-guide-matrix.json'),v=json('visual-accessibility-catalog.json'),l=json('claim-citation-ledger.json'),r=json('editorial-report.json'),reportMd=read('editorial-report.md');assert.equal(g.rows.length,60);assert.ok(g.rows.every(x=>x.contentHash&&x.visibleCharacterCount>500&&x.evidence.sections.count>1&&x.evidence.timing.snippets.length));assert.equal(v.items.length,36);assert.ok(v.items.filter(x=>x.type==='svg').every(x=>x.observed.role&&x.observed.title&&x.observed.description&&x.observed.viewBox&&Array.isArray(x.observed.visibleText)&&Array.isArray(x.references)));assert.deepEqual(r.summary,{critical:0,important:0,minor:0});assert.deepEqual(r.findings,[]);assert.match(reportMd,/no remaining classified editorial findings and is ready for a separately authorized integration-planning gate/i);assert.doesNotMatch(reportMd,/Resolve important visual-localization defects and word-level findings/i);assert.ok(v.items.every(x=>!x.observed.englishOnlyOnFrenchSupport));assert.ok(l.corpusHash&&l.corpusFiles.length>300);assert.ok(l.sources.every(x=>x.localizedDisplayNames&&x.canonicalTitle&&x.publisher&&x.verificationState&&x.occurrences===x.occurrenceCoordinates.length));assert.ok(l.claims.every(x=>x.claimHash&&x.line&&x.column&&x.claim.length));assert.doesNotMatch(JSON.stringify(json('style-guide.json').terms.map(x=>[x.preferredFrench,x.avoidFrench])),/\b(?:if|when)\b/i)});
test('explorer renders support-level rows and only direct source associations',()=>{const h=read('explorer.html');for(const x of ['filter-support','filter-language','support rows','r.visuals','r.interactives','r.path','min-height:44px','<noscript>','Static catalog fallback','Catalogue statique'])assert.ok(h.includes(x),x);assert.doesNotMatch(h,/<script[^>]+src=|<link[^>]+href=|fetch\s*\(/i);const rows=JSON.parse(h.match(/const rows=(\[[\s\S]*?\]);let lang=/)[1]);assert.equal(rows.length,300);assert.ok(rows.some(x=>x.visuals.length));assert.ok(rows.some(x=>!x.visuals.length));assert.ok(rows.every(x=>x.visuals.every(v=>v.includes(`/wave-${x.wave}/`))))});
test('standalone source-derived audit passes',()=>{const r=auditWave6(root);assert.deepEqual(r.errors,[]);assert.equal(r.supports,300);assert.equal(r.visuals,36)});
test('committed integration packet validates against its pinned baseline tree',()=>{
 const verifier=path.join(root,'fusion-preview','integration-packet','verify-packet.js');
 const run=cp.spawnSync(process.execPath,[verifier],{cwd:root,encoding:'utf8'});
 assert.equal(run.status,0,`${run.stdout}\n${run.stderr}`);
 assert.match(run.stdout,/RESULT PASS/);
});
test('audit retries transient prior-wave generator writes without accepting settled drift',()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'w6-stable-snapshot-'));fs.cpSync(root,tmp,{recursive:true,filter:src=>!src.includes(`${path.sep}node_modules${path.sep}`)&&!src.includes(`${path.sep}.git${path.sep}`)});
 const rel='fusion-preview/wave-2/en/beginner-09/exercises.html',p=path.join(tmp,rel),original=fs.readFileSync(p);fs.writeFileSync(p,Buffer.alloc(0));
 const writer=cp.spawn(process.execPath,['-e',`const fs=require('fs');setTimeout(()=>fs.writeFileSync(${JSON.stringify(p)},Buffer.from(${JSON.stringify(original.toString('base64'))},'base64')),60)`],{env:{...process.env,NODE_CHANNEL_FD:undefined},stdio:'ignore'});
 const r=auditWave6(tmp);assert.deepEqual(r.errors,[]);assert.equal(r.supports,300);assert.equal(r.visuals,36);writer.kill();
});
test('French editorial detector catches broad go/no-go terminology with exact coordinates',()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'w6-go-no-go-'));fs.cpSync(root,tmp,{recursive:true,filter:src=>!src.includes(`${path.sep}node_modules${path.sep}`)&&!src.includes(`${path.sep}.git${path.sep}`)});
 replace(tmp,'fusion-preview/wave-5/fr/intermediate-10/quiz.html','responsable de la décision de mise en service (feu vert / feu rouge)','responsable go/no-go');
 const {analyze}=require('../fusion-preview/wave-6/generate.js'),fresh=analyze(tmp),finding=fresh.report.findings.find(x=>x.id==='W6-E01');
 assert.ok(finding);assert.equal(finding.current,'go/no-go');assert.equal(finding.occurrenceCount,1);assert.equal(finding.coordinates[0].path,'fusion-preview/wave-5/fr/intermediate-10/quiz.html');assert.ok(auditWave6(tmp).errors.length>0);
 assert.match(fresh.reportMd,/Resolve the classified editorial findings/i);assert.doesNotMatch(fresh.reportMd,/no remaining classified editorial findings/i);
});
function mutate(name,fn){const tmp=fs.mkdtempSync(path.join(os.tmpdir(),`w6-${name}-`));fs.cpSync(root,tmp,{recursive:true,filter:src=>!src.includes(`${path.sep}node_modules${path.sep}`)&&!src.includes(`${path.sep}.git${path.sep}`)});fn(tmp);return auditWave6(tmp)}
function replace(tmp,rel,from,to){const p=path.join(tmp,rel),s=fs.readFileSync(p,'utf8');assert.ok(s.includes(from),`${rel}: ${from}`);fs.writeFileSync(p,s.replace(from,to))}
test('adversarial corpus mutations all cause nonzero audit failure',()=>{
 const cases=[
  ['duplicate ownership path',tmp=>{const a=path.join(tmp,'fusion-preview/wave-1/en/beginner-01/course.html'),b=path.join(tmp,'fusion-preview/wave-1/en/beginner-01/guide.html');fs.unlinkSync(b);fs.symlinkSync(a,b)}],
  ['emptied guide',tmp=>fs.writeFileSync(path.join(tmp,'fusion-preview/wave-5/fr/intermediate-10/guide.html'),'<!doctype html><html lang="fr"><title>vide</title></html>')],
  ['removed SVG semantics',tmp=>replace(tmp,'fusion-preview/wave-2/assets/evaluation-matrix.svg',' role="img" aria-labelledby="t d"','')],
  ['altered citation URL',tmp=>{const p=walk(path.join(tmp,'fusion-preview')).find(p=>/wave-[1-5].*\.html$/.test(p)&&fs.readFileSync(p,'utf8').includes('claim-citation'));const s=fs.readFileSync(p,'utf8');fs.writeFileSync(p,s.replace(/href="https:\/\/[^\"]+"/,'href="https://example.invalid/drift"'))}],
  ['untranslated English',tmp=>replace(tmp,'fusion-preview/wave-5/fr/intermediate-10/course.html','</h1>','</h1><p>Click here for the teacher note</p>')],
  ['broken visual association',tmp=>replace(tmp,'fusion-preview/wave-5/fr/intermediate-10/course.html','../../assets/intermediate-governance-loop.svg','../../assets/advanced-assurance-case.svg')],
  ['duplicate recommendation prose',tmp=>{const p=walk(path.join(tmp,'fusion-preview')).find(p=>/wave-[1-5].*\.html$/.test(p)&&fs.readFileSync(p,'utf8').includes('class="recommendation"'));const s=fs.readFileSync(p,'utf8'),m=s.match(/<[^>]+class="[^"]*recommendation[^"]*"[^>]*>[\s\S]*?<\/[^>]+>/);fs.writeFileSync(p,s.replace('</body>',m[0]+'</body>'))}]];
 for(const [name,fn] of cases){const r=mutate(name.replaceAll(' ','-'),fn);assert.ok(r.errors.length>0,`${name} should fail`)}
});
test('generator is idempotent and protects Waves 1-5',()=>{const protectedFiles=walk(path.join(root,'fusion-preview')).filter(f=>/wave-[1-5]\//.test(f)),beforeP=protectedFiles.map(f=>hash(fs.readFileSync(f))),generated=walk(base).filter(f=>!f.endsWith('generate.js')),before=generated.map(f=>hash(fs.readFileSync(f)));cp.execFileSync(process.execPath,[path.join(base,'generate.js')],{env:{...process.env,NODE_CHANNEL_FD:undefined}});assert.deepEqual(generated.map(f=>hash(fs.readFileSync(f))),before);assert.deepEqual(protectedFiles.map(f=>hash(fs.readFileSync(f))),beforeP)});
