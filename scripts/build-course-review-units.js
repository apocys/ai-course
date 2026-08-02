const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const ledger=require(path.join(root,'fusion-preview/wave-6/claim-citation-ledger.json'));
const evidenceDir=path.join(root,'fusion-preview/source-evidence');
const receipt=require(path.join(evidenceDir,'capture-receipt.json'));
const supplementary=require(path.join(evidenceDir,'supplementary-receipt.json'));
const receiptByUrl=new Map(receipt.entries.map(e=>[e.url,e]));
const byKey=new Map();
for(const c of ledger.claims){
 const key=`${c.sourceUrl}\0${c.contextHash}`;
 if(!byKey.has(key))byKey.set(key,{sourceUrl:c.sourceUrl,contextHash:c.contextHash,language:c.language,claimText:c.claim,contextText:c.context,occurrences:[]});
 byKey.get(key).occurrences.push({path:c.path,line:c.line,column:c.column});
}
const bySource=new Map();
for(const unit of byKey.values()){
 unit.occurrenceCount=unit.occurrences.length;
 unit.occurrences=unit.occurrences.slice(0,5);
 const r=receiptByUrl.get(unit.sourceUrl);
 unit.evidence={key:r?.key,snapshotPath:r?.snapshotPath,snapshotSha256:r?.snapshotSha256,landingCaptureStatus:r?.captureStatus,documentCapture:r?.documentCapture||null,supplementary:supplementary.entries.filter(x=>x.sourceUrl===unit.sourceUrl)};
 if(!bySource.has(unit.sourceUrl))bySource.set(unit.sourceUrl,[]);
 bySource.get(unit.sourceUrl).push(unit);
}
const sources=[...bySource].map(([url,units])=>({url,unitCount:units.length,units:units.sort((a,b)=>a.language.localeCompare(b.language)||a.contextHash.localeCompare(b.contextHash))})).sort((a,b)=>b.unitCount-a.unitCount||a.url.localeCompare(b.url));
const pack={schema:'course-claim-review-units/v1',generatedFrom:{ledgerSchema:ledger.schema,corpusHash:ledger.corpusHash},sourceCount:sources.length,reviewUnitCount:sources.reduce((n,s)=>n+s.unitCount,0),inheritanceRule:'A verdict may apply only to occurrences sharing the same sourceUrl and exact contextHash.',sources};
const out=path.join(evidenceDir,'review-units.json');fs.writeFileSync(out,JSON.stringify(pack,null,2)+'\n');
const batches=[{id:1,units:0,urls:[]},{id:2,units:0,urls:[]},{id:3,units:0,urls:[]}];
for(const s of sources){batches.sort((a,b)=>a.units-b.units||a.id-b.id);batches[0].urls.push(s.url);batches[0].units+=s.unitCount;}
batches.sort((a,b)=>a.id-b.id);
console.log(JSON.stringify({out,sourceCount:pack.sourceCount,reviewUnitCount:pack.reviewUnitCount,batches},null,2));
