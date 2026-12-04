const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.cwd();
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'application/octet-stream');
 fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({headless:true});const errors=[];
 try{
 for(let i=0;i<6;i++){
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push('Domain '+i+': '+e.message));
  await page.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort());
  await page.goto(url,{waitUntil:'domcontentloaded'});
  assert.equal(await page.locator('#roleDomainSelect').count(),0);
  await page.locator('.sso-btn').click();
  const rects=await page.locator('.business-role-card').evaluateAll(els=>els.map(x=>{const r=x.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}}));
  assert.equal(rects.length,5);assert.ok(rects[0].w>rects[1].w*2);assert.ok(rects[1].y>=rects[0].y+rects[0].h);
  await page.locator('.business-role-card button').nth(i%5).click();
  const cards=page.locator('#domainGrid .domain-card');assert.equal(await cards.count(),6);assert.equal(await page.locator('#domainGrid .dc-icon svg').count(),6);
  await cards.nth(i).click();assert.equal(await cards.nth(i).getAttribute('aria-pressed'),'true');
  await page.locator('#domainScreen .onboarding-actions button').click();await page.locator('.access-role-grid .role-card button').nth(i%3).click();
  await page.locator('.hub-context-card').waitFor();assert.ok((await page.locator('#medtechLastRefreshed').innerText()).includes('GMT'));
  assert.equal(await page.locator('#hubPriorityNav').innerText(),"");assert.equal(await page.locator('.subnav-btn.role-priority').count(),0);
  if(i%5!==0){assert.ok(await page.locator('.subnav-btn[hidden]').count()>0)}
  const measure=()=>page.evaluate(()=>{const a=document.querySelector('#hubSidebar').getBoundingClientRect(),b=document.querySelector('.app>.main').getBoundingClientRect();return {side:a.width,sideRight:a.right,left:b.left,main:b.width,screen:innerWidth,doc:document.documentElement.scrollWidth}});
  const initial=await measure();assert.ok(initial.sideRight<=initial.left+1);assert.ok(initial.doc<=initial.screen+1);
  await page.locator('#hubResize').focus();await page.keyboard.press('ArrowRight');
  const expanded=await measure();assert.ok(expanded.side>=initial.side+14);assert.ok(expanded.main<initial.main);
  await page.locator('#hubCollapse').click();const collapsed=await measure();assert.ok(collapsed.side<=66&&collapsed.main>expanded.main);assert.ok(collapsed.sideRight<=collapsed.left+1);
  await page.locator('#hubCollapse').click();assert.ok((await measure()).side>=200);
  await page.locator('#hubWiden').click();const wide=await measure();assert.ok(wide.side>=expanded.side&&wide.sideRight<=wide.left+1);
  await page.locator('#hubWiden').click();await page.locator('#hubContentWidth').selectOption('comfortable');assert.ok(await page.locator('#appScreen').evaluate(el=>el.classList.contains('hub-comfortable')));await page.locator('#hubContentWidth').selectOption('full');
  await page.locator('#hubOverall').check();assert.equal(await page.locator('.subnav-btn[hidden]').count(),0);
  await page.evaluate(()=>navigate('decisions'));assert.ok((await page.locator('#pageContent').innerText()).includes('Cross-functional decision lenses'));assert.equal(await page.locator('#pageContent .hub-card .hub-eyebrow').count(),5);
  const routes=[['insights'],['control'],['projects'],['reports'],['methodology'],['industry'],['ci','company-profiles'],['ci','news-alerts'],['ci','product-portfolio'],['ci','ma-partnerships'],['ci','social-digital'],['ci','strategy-positioning'],['ci','conference-kol'],['pmr','voc'],['pmr','expert-interviews'],['pmr','quant-surveys'],['repository']];
  for(const [t,id] of routes){
   await page.evaluate(([t,id])=>navigate(t,id),[t,id]);await page.waitForFunction(()=>document.querySelector('#pageContent').innerText.trim().length>40);
   if(t==='industry'){assert.equal(await page.locator('.hub-research-series').count(),2);assert.ok(await page.locator('.hub-historical').isVisible());}if((t==='ci'||t==='pmr')&&id)assert.equal(await page.locator('.hub-research-module[data-research-module="'+id+'"]').count(),1);if(t==='reports')assert.ok(await page.locator('.research-output').isVisible());if(t==='projects')assert.ok(await page.locator('.research-agenda').isVisible());if(t==='methodology')assert.ok(await page.locator('.research-methodology').isVisible());
   const body=await page.locator('#pageContent').innerText();assert.ok(!/\b(?:demo|prototype)\b/i.test(body),t+'/'+id+' contains obsolete wording');const m=await measure();assert.ok(m.sideRight<=m.left+1&&m.doc<=m.screen+1,t+'/'+id+' layout overflow');
  }
  if(i%3===2)assert.ok(await page.locator('input[type=file]').isDisabled());
  await page.evaluate(()=>navigate('insights'));await page.locator('#hubQuestion').fill('zzzznevermatch987654');await page.locator('#hubAskForm button[type=submit]').click();assert.ok((await page.locator('#hubAnswer').innerText()).includes('No matching evidence'));
  await page.locator('#hubOverall').uncheck();if(i%5!==0)assert.ok(await page.locator('.subnav-btn[hidden]').count()>0);
  await page.evaluate(()=>navigate('executive'));await page.reload({waitUntil:'domcontentloaded'});await page.locator('.hub-context-card').waitFor();assert.equal(await page.locator('#hubOverall').isChecked(),false);
  for(const width of [820,390]){
   await page.setViewportSize({width,height:844});assert.ok(await page.locator('#hubMenu').isVisible());assert.ok(!await page.locator('#hubSidebar').isVisible());await page.locator('#hubMenu').click();assert.equal(await page.locator('#hubMenu').getAttribute('aria-expanded'),'true');await page.locator('[data-hub-route=insights]').click();assert.equal(await page.locator('#hubMenu').getAttribute('aria-expanded'),'false');await page.locator('#hubQuestion').waitFor();const m=await measure();assert.ok(m.doc<=m.screen+1);assert.ok(m.main>=width-2);await page.evaluate(()=>navigate('industry'));await page.locator('.exec-tab[data-tab=historical]').click();assert.ok(await page.locator('.hub-historical').isVisible());const narrow=await measure();assert.ok(narrow.doc<=narrow.screen+1);
  }
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log('Passed six domains, five roles, three access modes, full-width leadership card, domain icons, keyboard resizing, collapse/expand, widen/restore, content width, overall scope, core routes, clean labels, Viewer limits, session restoration, desktop/tablet/mobile layout.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});