const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),os=require('node:os'),{execFileSync}=require('node:child_process');
const root=process.cwd(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'hub-export-'));
const server=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'application/octet-stream');
 fs.createReadStream(file).pipe(res)
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 const browser=await chromium.launch({headless:true});const errors=[];
 try{
 for(let i=0;i<6;i++){
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',acceptDownloads:true});
  page.on('pageerror',e=>errors.push('Domain '+i+': '+e.message));
  await page.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort());
  await page.goto(url,{waitUntil:'domcontentloaded'});
  assert.ok(await page.locator('#loginScreen .auth-panel').isVisible());assert.ok(await page.locator('#loginScreen .auth-visual').isVisible());assert.equal(await page.locator('#loginScreen .journey-steps').count(),0);assert.ok(await page.locator('#loginScreen .sso-btn').isVisible());assert.equal(await page.locator('#loginScreen .primary-btn').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(53, 121, 42)');
  await page.locator('#hubName').fill('Research User '+i);
  await page.locator('#email').fill('workspace@evalueserve.com');await page.locator('#password').fill('MedTech360');
  if(i===5)await page.locator('#loginScreen .sso-btn').click();else await page.locator('#loginScreen .primary-btn').click();
  await page.locator('#roleScreen').waitFor();
  assert.ok(await page.locator('#roleScreen .journey-steps').isVisible());
  const roles=page.locator('.business-role-card');assert.equal(await roles.count(),5);
  assert.equal(await roles.locator('button').first().innerText(),'Continue');
  if(i===5)await page.locator('#onboardOverall').check();else await roles.locator('button').nth(i%5).click();
  await page.locator('#domainScreen').waitFor();
  const cards=page.locator('#domainGrid .domain-card');assert.equal(await cards.count(),6);
  assert.equal(await page.locator('#domainGrid .dc-icon svg').count(),6);
  await cards.nth(i).click();assert.equal(await cards.nth(i).getAttribute('aria-pressed'),'true');
  await page.locator('#domainScreen .onboarding-actions button').click();await page.locator('.access-role-grid .role-card button').nth(i%3).click();
  await page.locator('#appScreen').waitFor();await page.locator('.hub-context-card').waitFor();if(i%3===2)assert.ok(!await page.locator('#hubGovernance').isVisible());else await page.locator('#hubGovernance').waitFor();
  await page.waitForFunction(()=>document.querySelector('#sideUserName').textContent.includes('Research User'));
  assert.equal(await page.locator('#sideUserName').innerText(),'Research User '+i);await page.locator('.leadership-center').waitFor();assert.ok(await page.locator('.leadership-news').isVisible());assert.ok(await page.locator('.leadership-decision').isVisible());
  assert.ok((await page.locator('#medtechLastRefreshed').innerText()).includes('GMT'));
  assert.ok((await page.locator('#hubNextRefresh').innerText()).includes('Upcoming scheduled refresh'));
  assert.ok(!await page.locator('#hubOverall').isVisible());assert.ok(!await page.locator('#hubWiden').isVisible());
  if(i===5)assert.equal(await page.locator('#contextTeam').innerText(),'Overall content');
  const measure=()=>page.evaluate(()=>{const a=document.querySelector('#hubSidebar').getBoundingClientRect(),b=document.querySelector('.app>.main').getBoundingClientRect();return {side:a.width,right:a.right,left:b.left,main:b.width,screen:innerWidth,doc:document.documentElement.scrollWidth}});
  const initial=await measure();assert.ok(initial.right<=initial.left+1);assert.ok(initial.doc<=initial.screen+1);
  await page.locator('#hubResize').focus();await page.keyboard.press('ArrowRight');await page.waitForTimeout(280);
  const expanded=await measure();assert.ok(expanded.side>=initial.side+12&&expanded.main<initial.main);
  await page.locator('#hubCollapse').click();await page.waitForTimeout(280);const collapsed=await measure();assert.ok(collapsed.side<=66&&collapsed.main>expanded.main);assert.ok(collapsed.right<=collapsed.left+1);
  await page.locator('#hubCollapse').click();await page.waitForTimeout(280);
  await page.locator('#hubContentWidth').selectOption('4:3');assert.equal(await page.locator('#appScreen').getAttribute('data-content-layout'),'4:3');await page.locator('#hubContentWidth').selectOption('full');
  // Access, domain and team editing each return directly to MY HUB.
  const domain=await page.locator('#contextDomain').innerText(),team=await page.locator('#contextTeam').innerText(),access=await page.locator('#contextAccess').innerText();
  if(i%3===0){await page.locator('#contextAccess').click();await page.locator('#accessScreen').waitFor();await page.locator('#accessScreen .role-card button').nth(i%3).click();await page.locator('#appScreen').waitFor()}else assert.ok(await page.locator('#contextAccess').locator('..').isDisabled());
  assert.equal(await page.locator('#contextDomain').innerText(),domain);assert.equal(await page.locator('#contextTeam').innerText(),team);
  await page.locator('#contextDomain').click();await page.locator('#domainScreen').waitFor();await cards.nth(i).click();await page.locator('#domainScreen .onboarding-actions button').click();await page.locator('#appScreen').waitFor();
  assert.equal(await page.locator('#contextTeam').innerText(),team);assert.equal(await page.locator('#contextAccess').innerText(),access);
  await page.locator('#contextTeam').click();await page.locator('#roleScreen').waitFor();await page.locator('#onboardOverall').check();await page.locator('#appScreen').waitFor();
  assert.equal(await page.locator('#contextTeam').innerText(),'Overall content');assert.equal(await page.locator('#contextDomain').innerText(),domain);assert.equal(await page.locator('#contextAccess').innerText(),access);
  const routes=[['insights'],['control'],['projects'],['reports'],['methodology'],['industry'],['ci','company-profiles'],['ci','news-alerts'],['ci','product-portfolio'],['ci','ma-partnerships'],['ci','social-digital'],['ci','strategy-positioning'],['ci','conference-kol'],['pmr','voc'],['pmr','expert-interviews'],['pmr','quant-surveys'],['repository']];
  for(const [t,id] of routes){
   await page.evaluate(([t,id])=>navigate(t,id),[t,id]);await page.waitForFunction(()=>document.querySelector('#pageContent').innerText.trim().length>40);await page.waitForTimeout(80);
   if(t==='insights'){await page.locator('.engine-layout').waitFor();assert.ok(await page.locator('.engine-source').count()>=4)}
   if(id==='company-profiles'){await page.locator('#hubFilterDock .cp-filter-shell').waitFor();const layout=await page.evaluate(()=>{const f=document.querySelector('#hubFilterDock'),p=document.querySelector('#pageContent');p.scrollTop=350;return {filterBottom:f.getBoundingClientRect().bottom,contentTop:p.getBoundingClientRect().top,scrolled:p.scrollTop}});assert.ok(layout.filterBottom<=layout.contentTop+1&&layout.scrolled>0,JSON.stringify(layout))}
   if(t==='industry'){await page.locator('.exec-tab[data-tab=historical]').click();assert.equal(await page.locator('.hub-research-series').count(),2);await page.locator('.hub-historical').waitFor();}
   if((t==='ci'||t==='pmr')&&id){assert.equal(await page.locator('.hub-research-module[data-research-module="'+id+'"]').count(),1);await page.locator('.research-open').waitFor()}
   if(t==='reports')assert.ok(await page.locator('.research-output').isVisible());if(t==='projects')assert.ok(await page.locator('.research-agenda').isVisible());if(t==='methodology')assert.ok(await page.locator('.research-methodology').isVisible());
   if(t==='pmr'||id==='social-digital'){await page.locator('.qual-v5').waitFor();assert.ok((await page.locator('.synthetic-evidence-notice').innerText()).includes('Synthetic'))}
   if(id==='conference-kol')await page.locator('.conference-timeline-v5').waitFor();
   if(t==='repository'){const headings=await page.locator('#pageContent section h2').allTextContents();assert.ok(headings.indexOf('Upload from local system')<headings.indexOf('Document library'));assert.ok(headings.indexOf('Connect external repositories & intelligence sources')<headings.indexOf('Document library'))}
   const m=await measure();assert.ok(m.right<=m.left+1&&m.doc<=m.screen+1,t+'/'+id+' layout overflow '+JSON.stringify(m))
  }
  if(i%3===2)assert.ok(await page.locator('input[type=file]').isDisabled());

  // Specialized PMR: all fourteen research types, every domain, distinct visual grammars and filters.
  await page.evaluate(()=>navigate('pmr'));await page.locator('.pmr-directory-card').first().waitFor();assert.equal(await page.locator('.pmr-directory-card').count(),17);await page.locator('#pmrDirectorySearch').fill('Patient & Caregiver Preferences');assert.equal(await page.locator('.pmr-directory-card:visible').count(),1);await page.locator('#pmrDirectorySearch').clear();
  const specialized=[['csat','.pmr-rating-package'],['nps','.pmr-rating-package'],['brand-switching','.pmr-brand-matrix'],['buying-procurement','.pmr-swimlane'],['adoption-barriers','.pmr-adoption-path'],['concept-testing','.pmr-concept-deck'],['pricing-value','.pmr-value-matrix'],['usability-workflow','.pmr-task-matrix'],['customer-effort','.pmr-effort-map'],['patient-preference','.pmr-preference-canvas'],['needs-segmentation','.pmr-segment-board'],['message-testing','.pmr-message-ladder'],['payer-access','.pmr-access-board'],['education-training','.pmr-learning-path']];
  for(const [id,visual] of specialized){
   await page.evaluate(id=>navigate('pmr',id),id);await page.locator(visual).waitFor();assert.equal(await page.locator('.pmr-case-card').count(),3);assert.ok((await page.locator('.pmr-special-tag').innerText()).includes('Synthetic'));
   await page.locator('#hubFilterDock .pmr-study-filters').waitFor();assert.equal(await page.locator('.pmr-study-table tbody tr').count(),3);
   const sizes=await measure();assert.ok(sizes.doc<=sizes.screen+1,JSON.stringify(sizes));
   if(id==='csat'||id==='nps'){const expected=await page.evaluate(id=>{const ratings=HUB_PMR_STUDIES.domainData[currentDomain][id].flatMap(x=>x.state);const value=id==='csat'?100*ratings.filter(x=>x>=4).length/ratings.length:100*(ratings.filter(x=>x>=9).length-ratings.filter(x=>x<=6).length)/ratings.length;return id==='csat'?value.toFixed(1)+'%':(value>0?'+':'')+value.toFixed(1)},id);assert.equal(await page.locator('.pmr-rating-summary>div:first-child>strong').innerText(),expected)}
   if(id==='csat'&&i===0){await page.locator('[data-pmr-ratings]').click();await page.locator('#hubDetailDialog [data-rating-group]').last().click();await page.locator('#hubDetailDialog [data-rating-case]').first().click();await page.locator('#hubDetailDialog [data-pmr-evidence]').click();assert.ok((await page.locator('#hubDetailDialog h2').innerText()).includes('Evidence and validation'));await page.locator('#hubDetailDialog [data-close]').click()}
   if((id==='brand-switching'||id==='patient-preference')&&i===0){await page.locator('[data-pmr-map]').click();await page.locator('#hubDetailDialog [data-map-case]').first().click();await page.locator('#hubDetailDialog [data-pmr-evidence]').click();await page.locator('#hubDetailDialog [data-close]').click()}
   if((id==='pricing-value'||id==='payer-access')&&i===0){await page.locator('#hubExportTiles').click();assert.ok(await page.locator('#hubDetailDialog [data-export-kind="Chart / visual"]').count()>0);await page.locator('#hubDetailDialog [data-close]').click()}
   if(id==='csat'){await page.locator('#hubFilterDock select[name=persona]').selectOption({index:1});await page.waitForFunction(()=>document.querySelectorAll('.pmr-case-card').length===1);await page.locator('#hubFilterDock [data-pmr-reset]').click();await page.waitForFunction(()=>document.querySelectorAll('.pmr-case-card').length===3);}
  }

  await page.evaluate(()=>navigate('ci','product-portfolio'));await page.locator('.ci-product-table').waitFor();
  await page.waitForFunction(()=>document.querySelectorAll('.ci-product-table').length===1);
  if(i%3===0){const handle=page.locator('.ci-product-table .column-handle').first();await handle.waitFor({state:'visible'});const before=await page.locator('.ci-product-table col').first().evaluate(e=>parseInt(e.style.width));await handle.focus();await page.keyboard.press('ArrowRight');assert.ok((await page.locator('.ci-product-table col').first().evaluate(e=>parseInt(e.style.width)))>before);assert.ok(await page.locator('.gov-save-layout').count()>0)}else{assert.equal(await page.locator('.ci-product-table .column-handle').count(),0);assert.equal(await page.locator('.ci-product-table .row-handle').count(),0)}
  await page.locator('.research-open').click();await page.locator('#hubDetailDialog[open]').waitFor();await page.locator('#hubDetailDialog [data-source-layer]').click();await page.locator('#hubDetailDialog [data-deeper]').click();assert.ok((await page.locator('#hubDetailDialog h2').innerText()).includes('Evidence interpretation'));await page.locator('#hubDetailDialog [data-close]').click();
  await page.evaluate(()=>navigate('industry'));await page.locator('.exec-tab[data-tab=historical]').click();await page.locator('.hub-research-series .chart-explore').first().click();assert.ok((await page.locator('#hubDetailDialog h2').innerText()).includes('Chart breakdown'));await page.locator('#hubDetailDialog [data-chart-point]').first().click();assert.ok((await page.locator('#hubDetailDialog h2').innerText()).includes('Selected observation'));await page.locator('#hubDetailDialog [data-point-evidence]').click();assert.ok((await page.locator('#hubDetailDialog h2').innerText()).includes('Evidence and validation'));await page.locator('#hubDetailDialog [data-close]').click();
  if(i===0){
   await page.locator('#hubExportTiles').click();await page.locator('#hubDetailDialog [data-clear-all]').click();assert.ok(await page.locator('#hubDetailDialog [data-export-kind="Chart / visual"]').count()>=2);await page.locator('#hubDetailDialog [data-export-kind="Chart / visual"] input[name=exportTile]').first().check();
   for(const format of ['xlsx','pptx','csv']){
    await page.locator('#hubExportFormat').selectOption(format);const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#hubDetailDialog [data-download]').click()]);const file=path.join(tmp,'selected.'+format);await download.saveAs(file);assert.ok(fs.statSync(file).size>100);
    if(format==='csv')assert.ok(fs.readFileSync(file,'utf8').includes('Period / category'));if(format!=='csv')execFileSync('python3',['-c','import zipfile,sys,xml.etree.ElementTree as E; z=zipfile.ZipFile(sys.argv[1]); assert z.testzip() is None; assert "[Content_Types].xml" in z.namelist(); [E.fromstring(z.read(n)) for n in z.namelist() if n.endswith((".xml",".rels"))]',file],{stdio:'inherit'})
   }
   await page.locator('#hubDetailDialog [data-close]').click()
  }
  await page.evaluate(()=>navigate('insights'));await page.locator('#hubQuestion').fill('zzzznevermatch987654');await page.locator('#hubAskForm button[type=submit]').click();assert.ok((await page.locator('#hubAnswer').innerText()).includes('No matching evidence'));assert.ok((await page.locator('#hubAskForm button[type=submit]').innerText()).includes('Go for evidence-based analysis'));
  await page.evaluate(()=>navigate('executive'));await page.reload({waitUntil:'domcontentloaded'});await page.locator('.hub-context-card').waitFor();await page.waitForFunction(()=>document.querySelector('#contextTeam').textContent==='Overall content');
  assert.equal(await page.locator('#sideUserName').innerText(),'Research User '+i);
  for(const width of [820,390]){
   await page.setViewportSize({width,height:844});await page.waitForTimeout(100);assert.ok(await page.locator('#hubMenu').isVisible());assert.ok(!await page.locator('#hubSidebar').isVisible());await page.locator('#hubMenu').click();assert.equal(await page.locator('#hubMenu').getAttribute('aria-expanded'),'true');await page.locator('[data-hub-route=insights]').click();assert.equal(await page.locator('#hubMenu').getAttribute('aria-expanded'),'false');
   await page.evaluate(()=>navigate('industry'));await page.locator('.exec-tab[data-tab=historical]').click();await page.locator('.hub-historical').waitFor();const narrow=await measure();assert.ok(narrow.doc<=narrow.screen+1,JSON.stringify(narrow));assert.ok(narrow.main>=width-2);await page.evaluate(()=>navigate('pmr','adoption-barriers'));await page.locator('.pmr-adoption-path').waitFor();const narrowPMR=await measure();assert.ok(narrowPMR.doc<=narrowPMR.screen+1,JSON.stringify(narrowPMR));
  }
  await page.close()
 }
 // Governance end-to-end: three separately named sessions in one persistent browser origin.
 const govPage=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',acceptDownloads:true});
 govPage.on('pageerror',e=>errors.push('Governance: '+e.message));
 await govPage.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 await govPage.goto(url,{waitUntil:'domcontentloaded'});
 async function loginGov(name,role){
  if(await govPage.locator('#appScreen').isVisible()){await govPage.evaluate(()=>logout());await govPage.locator('#loginScreen').waitFor()}
  await govPage.locator('#hubName').fill(name);await govPage.locator('#email').fill('workspace@evalueserve.com');await govPage.locator('#password').fill('MedTech360');await govPage.locator('#loginScreen .primary-btn').click();await govPage.locator('#roleScreen').waitFor();
  await govPage.locator('#onboardOverall').check();await govPage.locator('#domainScreen').waitFor();await govPage.locator('#domainGrid .domain-card').first().click();await govPage.locator('#domainScreen .onboarding-actions button').click();await govPage.locator('.access-role-grid .role-card button').nth(role).click();await govPage.locator('#appScreen').waitFor();await govPage.locator('.leadership-center').waitFor();
 }
 const d=govPage.locator('#hubDetailDialog');
 async function selectComponent(term,kind='Tile'){
  await govPage.locator('#hubGovernance').click();await d.locator('[data-gov-find]').fill(term);
  const row=d.locator('[data-gov-target]:visible').filter({hasText:kind}).first();await row.waitFor();await row.click();await d.locator('[data-gov-editor]').waitFor();
 }
 async function publish(audience){
  await d.locator('[data-gov-editor] button[type=submit]').click();await d.locator('[data-gov-publish]').waitFor();await d.locator('input[name=audience][value="'+audience+'"]').check();await d.locator('[data-gov-publish] button[type=submit]').click();await d.waitFor({state:'hidden'});
 }
 await loginGov('Governance Owner',0);
 await selectComponent('Decision agenda');await d.locator('input[name=width]').fill('75');await d.locator('select[name=noteAction]').selectOption('add');await d.locator('textarea[name=note]').fill('Owner-only workspace note');await publish('self');
 await govPage.locator('.leadership-decision .gov-note').waitFor();assert.ok((await govPage.locator('.leadership-decision .gov-note').innerText()).includes('Owner-only workspace note'));
 assert.equal(await govPage.locator('.leadership-decision').evaluate(el=>el.style.getPropertyValue('--gov-width')),'75%');
 await selectComponent('Decision agenda');await d.locator('select[name=visibility]').selectOption('hide');await publish('viewer');await govPage.locator('.leadership-decision').waitFor({state:'visible'});
 await loginGov('Governance Contributor',1);assert.ok(await govPage.locator('.leadership-decision').isVisible());assert.equal(await govPage.locator('.leadership-decision .gov-note').count(),0);
 await selectComponent('Decision agenda');await d.locator('select[name=noteAction]').selectOption('add');await d.locator('textarea[name=note]').fill('Contributor proposed note');await d.locator('textarea[name=reason]').fill('Please validate the decision criteria.');await d.locator('[data-gov-editor] button[type=submit]').click();await d.waitFor({state:'hidden'});assert.equal(await govPage.locator('.leadership-decision .gov-note').count(),0);
 await loginGov('Governance Viewer',2);assert.ok(!await govPage.locator('#hubGovernance').isVisible());assert.ok(!await govPage.locator('.leadership-decision').isVisible());
 await govPage.evaluate(()=>navigate('ci','product-portfolio'));await govPage.locator('.ci-product-table').waitFor();assert.equal(await govPage.locator('.column-handle').count(),0);
 await loginGov('Governance Owner',0);await govPage.locator('#hubGovernance').click();await d.locator('[data-gov-requests]').click();await d.locator('[data-review]').first().click();await d.locator('[data-approve]').click();await d.locator('input[name=audience][value=contributor]').check();await d.locator('[data-gov-publish] button[type=submit]').click();await d.waitFor({state:'hidden'});
 await loginGov('Governance Contributor',1);await govPage.locator('.leadership-decision .gov-note').waitFor();assert.ok((await govPage.locator('.leadership-decision .gov-note').innerText()).includes('Contributor proposed note'));
 await govPage.reload({waitUntil:'domcontentloaded'});await govPage.locator('.leadership-decision .gov-note').waitFor();assert.ok((await govPage.locator('.leadership-decision .gov-note').innerText()).includes('Contributor proposed note'));
 await loginGov('Governance Viewer',2);assert.ok(!await govPage.locator('.leadership-decision').isVisible());await govPage.locator('#hubExportTiles').click();assert.ok(!(await d.locator('.export-list').innerText()).includes('Decision agenda'));await d.locator('[data-close]').click();
 await loginGov('Governance Owner',0);await govPage.evaluate(()=>navigate('ci','company-profiles'));await govPage.locator('.cp-filter-shell').waitFor();await govPage.locator('#hubGovernance').click();await d.locator('[data-gov-target]').filter({hasText:'Page'}).first().click();await d.locator('select[name=visibility]').selectOption('hide');await publish('viewer');
 await loginGov('Governance Viewer',2);await govPage.evaluate(()=>{location.hash='ci/company-profiles'});await govPage.locator('.gov-blocked-placeholder').waitFor();await govPage.locator('.cp-filter-shell').waitFor({state:'detached'});assert.ok(!await govPage.locator('#hubSidebar [data-route="ci/company-profiles"]').isVisible());
 await loginGov('Governance Owner',0);await govPage.locator('#hubGovernance').click();await d.locator('[data-gov-changes]').click();await d.locator('[data-undo]').first().click();await d.locator('[data-confirm-undo]').click();await d.waitFor({state:'hidden'});
 await loginGov('Governance Viewer',2);await govPage.evaluate(()=>navigate('ci','company-profiles'));await govPage.locator('.cp-filter-shell').waitFor();await govPage.close();
 console.log('Governance UI: owner edits, audience scoping, contributor request, approval, viewer restrictions, local persistence, export exclusion and undo passed.');

 assert.deepEqual(errors,[]);
 console.log('Six domains, role/access onboarding and direct context changes, overall content, responsive sidebar, route coverage, source drill-down, qualitative cases, conference timeline, column resizing, spreadsheet/slide/CSV exports, session restoration, desktop/tablet/mobile passed.');
 }finally{await browser.close();server.close();fs.rmSync(tmp,{recursive:true,force:true})}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});