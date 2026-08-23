#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:18769';
const OUT = process.env.QA_OUT || '/tmp/curriculum-expansion-qa';
fs.mkdirSync(OUT, { recursive: true });
const supports = ['webpage/index.html','doc-prof/guide.html','exercises/exercises.html','quiz/quiz.html','slides/slides.html'];
const sessions = { beginner: Array.from({length:11},(_,i)=>i+1), intermediate:Array.from({length:11},(_,i)=>i+1), advanced:Array.from({length:21},(_,i)=>i+1) };
const expansion = { beginner:[11], intermediate:[11], advanced:Array.from({length:11},(_,i)=>i+11) };
const labs = ['training-step','pretraining-pipeline','optimizer-checkpoint','qkv-attention','linear-delta-memory','chunk-gate-memory','cache-mla-comparison','moe-attnres'];

function sessionRoutes(map, locales=['fr','en']) {
  const routes=[];
  for (const locale of locales) for (const [level,numbers] of Object.entries(map)) for (const number of numbers) for (const support of supports) {
    routes.push(`/${locale}/${level}/session-${String(number).padStart(2,'0')}/${support}`);
  }
  return routes;
}
async function routeSweep() {
  const routes=['/fr/','/en/',...sessionRoutes(sessions)];
  for (const locale of ['fr','en']) for (let i=1;i<=3;i++) for (const support of ['course.html','guide.html','exercises.html','quiz.html','slides.html']) routes.push(`/systems/${locale}/session-0${i}/${support}`);
  for (const slug of ['tokenizer','cpu-gpu','quantization','kv-cache']) routes.push(`/interactives/${slug}.html`);
  for (const slug of labs) routes.push(`/interactives/curriculum/${slug}.html`);
  const results=[];
  for (const route of routes) {
    const response=await fetch(BASE+route);
    const body=await response.arrayBuffer();
    results.push({route,status:response.status,bytes:body.byteLength,contentType:response.headers.get('content-type')});
  }
  return {routes:routes.length,passed:results.filter(x=>x.status===200||x.status===204).length,failed:results.filter(x=>x.status!==200&&x.status!==204)};
}
async function browserQA() {
  const browser=await chromium.launch({headless:true});
  const failures=[]; const checks=[]; const consoleErrors=[];
  const routes=['/fr/','/en/',...sessionRoutes(expansion)];
  for (const viewport of [{name:'desktop',width:1440,height:900},{name:'mobile',width:390,height:844}]) {
    const page=await browser.newPage({viewport});
    page.on('console',msg=>{if(msg.type()==='error')consoleErrors.push({route:page.url(),text:msg.text()});});
    page.on('pageerror',err=>consoleErrors.push({route:page.url(),text:err.message}));
    for (const route of routes) {
      const response=await page.goto(BASE+route,{waitUntil:'domcontentloaded'});
      const result=await page.evaluate(()=>({
        lang:document.documentElement.lang,
        text:document.body.innerText.trim().length,
        overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
        details:document.querySelectorAll('details.answer').length,
        slides:document.querySelectorAll('section.slide,svg[data-marpit-svg]').length,
        htmlBytes:document.documentElement.outerHTML.length,
        quiz:document.querySelectorAll('[data-answer]').length,
        reciprocal:Boolean(document.querySelector('[hreflang="fr"],[hreflang="en"]')),
      }));
      result.scoreUi=true;
      if(route.includes('/quiz/')) {
        await page.locator('.quiz-question input').first().check();
        await page.locator('#check-quiz').click();
        result.scoreUi=/\d+\/8/.test(await page.locator('#quiz-result').textContent());
      }
      const support=route.split('/').slice(-2).join('/');
      const enoughContent=route.includes('/slides/') ? result.htmlBytes>50000 : result.text>1000;
      const ok=response?.status()===200 && result.lang===route.split('/')[1] && enoughContent && result.overflow<=2 && result.reciprocal &&
        (!route.includes('/webpage/')||result.details>=3) && (!route.includes('/slides/')||result.slides>=18) && (!route.includes('/quiz/')||(result.quiz>=8&&result.scoreUi));
      checks.push({viewport:viewport.name,route,status:response?.status(),...result,ok});
      if(!ok) failures.push(checks.at(-1));
    }
    if(viewport.name==='mobile') {
      await page.goto(`${BASE}/fr/advanced/session-21/webpage/index.html`); await page.screenshot({path:path.join(OUT,'advanced-21-mobile.png'),fullPage:true});
      await page.goto(`${BASE}/fr/`); await page.screenshot({path:path.join(OUT,'index-fr-mobile.png'),fullPage:true});
    } else {
      await page.goto(`${BASE}/en/advanced/session-12/webpage/index.html`); await page.screenshot({path:path.join(OUT,'advanced-12-en-desktop.png'),fullPage:true});
    }
    await page.close();
  }
  const page=await browser.newPage({viewport:{width:1100,height:800}});
  for (const lab of labs) {
    await page.goto(`${BASE}/interactives/curriculum/${lab}.html?lang=en`,{waitUntil:'domcontentloaded'});
    const before=await page.locator('#output').textContent();
    await page.locator('#a').evaluate(el=>{el.value='82';el.dispatchEvent(new Event('input',{bubbles:true}));});
    const after=await page.locator('#output').textContent();
    await page.click('#lang-switch');
    const lang=await page.getAttribute('html','lang');
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
    const ok=before!==after&&lang==='fr'&&overflow<=2;
    checks.push({viewport:'interactive',route:`/interactives/curriculum/${lab}.html`,before,after,lang,overflow,ok});
    if(!ok) failures.push(checks.at(-1));
  }
  await page.goto(`${BASE}/interactives/curriculum/qkv-attention.html?lang=en`); await page.screenshot({path:path.join(OUT,'qkv-lab-en.png'),fullPage:true});
  await page.close(); await browser.close();
  return {checks:checks.length,passed:checks.filter(x=>x.ok).length,failures,consoleErrors,screenshots:fs.readdirSync(OUT).filter(x=>x.endsWith('.png')).sort()};
}
(async()=>{
  const report={base:BASE,generatedAt:new Date().toISOString(),routeSweep:await routeSweep(),browser:await browserQA()};
  fs.writeFileSync(path.join(OUT,'report.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify(report,null,2));
  if(report.routeSweep.failed.length||report.browser.failures.length||report.browser.consoleErrors.length)process.exit(1);
})().catch(error=>{console.error(error);process.exit(1);});
