#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),preview=path.join(root,'fusion-preview'),packet=path.join(preview,'integration-packet'),output=path.join(packet,'preview-approved.sha256'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function walk(dir,files=[]){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(file===packet||file.startsWith(`${packet}${path.sep}`))continue;if(entry.isSymbolicLink())throw new Error(`symlink is outside approved manifest semantics: ${path.relative(root,file)}`);if(entry.isDirectory())walk(file,files);else if(entry.isFile())files.push(file)}return files}
const files=walk(preview).sort(),manifest=files.map(file=>`${sha(fs.readFileSync(file))}  ${path.relative(root,file).replaceAll(path.sep,'/')}`).join('\n')+'\n';
if(process.argv.includes('--check')){const current=fs.existsSync(output)?fs.readFileSync(output,'utf8'):'';if(current!==manifest){console.error(JSON.stringify({status:'drift',files:files.length,expectedManifestSha256:sha(Buffer.from(manifest)),currentManifestSha256:sha(Buffer.from(current))}));process.exit(1)}}else fs.writeFileSync(output,manifest);
console.log(JSON.stringify({status:'pass',mode:process.argv.includes('--check')?'check':'write',files:files.length,manifestSha256:sha(Buffer.from(manifest)),output:path.relative(root,output).replaceAll(path.sep,'/')}));
