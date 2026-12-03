const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(x=>x[1]);
const styles=[...html.matchAll(/<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?"/g)].map(x=>x[1]);
assert.equal(scripts.length,35);
assert.equal(styles.length,5);
for(const p of [...scripts,...styles])assert.ok(fs.existsSync(p),p);
for(const p of scripts)execFileSync(process.execPath,['--check',p],{stdio:'inherit'});
const ctx=vm.createContext({console});
ctx.window=ctx;
for(const p of scripts.filter(x=>x.startsWith('data-')))vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:p});
assert.equal(Object.keys(ctx.DOMAIN_DATA).length,6);
assert.equal(Object.keys(ctx.MEDTECH_REFRESH).length,6);
assert.equal(ctx.MEDTECH_RESEARCH_AS_OF,'2026-12-03');
assert.ok(Number.isFinite(Date.parse(ctx.MEDTECH_LAST_REFRESHED_AT)));
assert.ok(ctx.CI_SUBSEGMENTS.length>=7);
assert.ok(ctx.PMR_SUBSEGMENTS.length>=3);
for(const [domain,refresh] of Object.entries(ctx.MEDTECH_REFRESH)){
 assert.ok(refresh.signals.length>0,domain+' signals');
 assert.equal(Object.keys(refresh.byRole).length,5,domain+' roles');
}
for(const id of ['hubResize','hubCollapse','hubOverall','onboardOverall','hubContentWidth','hubName','hubSidebar','hubMenu','pageContent','medtechLastRefreshed'])assert.ok(html.includes('id="'+id+'"'),id);
console.log('Asset presence, JavaScript syntax, data initialization, six-domain/five-role research coverage and UI hooks passed.');
assert.ok(!html.includes('id="roleDomainSelect"'));assert.ok(html.includes('app-workspace.js'));
