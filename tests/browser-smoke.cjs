const { chromium }=require('playwright');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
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
 const browser=await chromium.launch({headless:true});
 const errors=[];
 try{
  for(let i=0;i<6;i++){
   const page=await browser.newPage({viewport:{width:1440,height:900}});
   page.on('pageerror',e=>errors.push('Domain '+i+': '+e.message));
   await page.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort());
   await page.goto(url,{waitUntil:'domcontentloaded'});
   await page.locator('.sso-btn').click();
   await page.locator('.business-role-card button').nth(i%5).click();
   const values=await page.locator('#roleDomainSelect option').evaluateAll(opts=>opts.map(x=>x.value));
   assert.equal(values.length,6);
   await page.locator('#roleDomainSelect').selectOption(values[i]);
   await page.locator('#domainScreen .onboarding-actions button').click();
   await page.locator('.access-role-grid .role-card button').nth(i%3).click();
   await page.locator('.hub-context-card').waitFor();
   assert.ok((await page.locator('#medtechLastRefreshed').innerText()).includes('GMT'));
   const routes=[['insights'],['decisions'],['control'],['projects'],['reports'],['methodology'],['industry'],['ci','company-profiles'],['ci','news-alerts'],['pmr','voc'],['pmr','expert-interviews'],['pmr','quant-surveys'],['repository']];
   for(const [t,id] of routes){
    await page.evaluate(([t,id])=>navigate(t,id),[t,id]);
    assert.ok((await page.locator('#pageContent').innerText()).trim().length>40,t+'/'+id);
   }
   if(i%3===2)assert.ok(await page.locator('input[type=file]').isDisabled());
   await page.evaluate(()=>navigate('insights'));
   await page.locator('#hubQuestion').fill('zzzznevermatch987654');
   await page.locator('#hubAskForm button[type=submit]').click();
   assert.ok((await page.locator('#hubAnswer').innerText()).includes('No matching evidence'));
   await page.evaluate(()=>navigate('executive'));
   await page.reload({waitUntil:'domcontentloaded'});
   await page.locator('.hub-context-card').waitFor();
   await page.setViewportSize({width:390,height:844});
   await page.locator('#hubMenu').click();
   assert.equal(await page.locator('#hubMenu').getAttribute('aria-expanded'),'true');
   await page.locator('[data-hub-route=insights]').click();
   assert.equal(await page.locator('#hubMenu').getAttribute('aria-expanded'),'false');
   await page.locator('#hubQuestion').waitFor();
   await page.close();
  }
  assert.deepEqual(errors,[]);
  console.log('Six domain configurations, five roles, three access modes, core and added routes, no-match retrieval, Viewer restrictions, session restore and mobile navigation passed.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});